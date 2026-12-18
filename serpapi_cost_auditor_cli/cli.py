import json
import sys
from .mcp import start_mcp_server
from .pretty import render_pretty
from .auditor import audit_serpapi_cost, map_serpapi_engine, migrate_serpapi_code, diagnose_serpapi_error


def main(argv=None):
    args_list = list(sys.argv[1:] if argv is None else argv)
    if not args_list or args_list[0] == "mcp" or "--mcp" in args_list:
        start_mcp_server()
        return
    cmd = args_list[0]
    if cmd in ("-h", "--help", "help"):
        print("serpapi-cost-auditor-cli (v0.1.0)\nUsage: serpapi-cost-auditor-cli [mcp|audit|migrate|map|diagnose]")
        return
    def get_flag(name, default=""):
        f = f"--{name}"
        if f in args_list:
            i = args_list.index(f)
            if i + 1 < len(args_list):
                return args_list[i + 1]
        return default
    arm = get_flag("arm", "d")
    want_pretty = "--pretty" in args_list or (sys.stdout.isatty() and "--json" not in args_list)
    if cmd == "audit":
        out = audit_serpapi_cost(int(get_flag("searches", "15000")), get_flag("engine", "google"), arm=arm)
    elif cmd == "migrate":
        out = migrate_serpapi_code(args_list[1] if len(args_list) > 1 else "", arm=arm)
    elif cmd == "map":
        out = map_serpapi_engine(args_list[1] if len(args_list) > 1 else "google")
    elif cmd == "diagnose":
        out = diagnose_serpapi_error(int(get_flag("status", "200")), get_flag("body", ""), arm=arm)
    else:
        raise SystemExit(f"Unknown command: {cmd}")
    print(render_pretty("SerpApi Cost Auditor", out) if want_pretty else json.dumps(out, indent=2))
