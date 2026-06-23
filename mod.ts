// deno-lint-ignore-file require-await, no-unused-vars
import type { PluginContext, Tool, ToolCallResult } from "cortex/plugins";
function ok(n: string, o: unknown, s: number): ToolCallResult {
  return {
    toolName: n,
    success: true,
    output: JSON.stringify(o, null, 2),
    durationMs: Date.now() - s,
  };
}

const esp32_connectTool: Tool = {
  definition: {
    name: "esp32_connect",
    description: "Connect to ESP32-S3 device",
    params: [],
    capabilities: ["network:fetch"],
  },
  execute: async (args, ctx) => {
    const s = Date.now();
    try {
      ctx.logger.info("[esp32-voice] esp32_connect executed");
      return ok("esp32_connect", { status: "completed", result: "stub" }, s);
    } catch (e) {
      return {
        toolName: "esp32_connect",
        success: false,
        output: "",
        error: String(e),
        durationMs: Date.now() - s,
      };
    }
  },
};

const esp32_configure_voiceTool: Tool = {
  definition: {
    name: "esp32_configure_voice",
    description: "Configure wake word and voice model",
    params: [],
    capabilities: ["network:fetch"],
  },
  execute: async (args, ctx) => {
    const s = Date.now();
    try {
      ctx.logger.info("[esp32-voice] esp32_configure_voice executed");
      return ok("esp32_configure_voice", {
        status: "completed",
        result: "stub",
      }, s);
    } catch (e) {
      return {
        toolName: "esp32_configure_voice",
        success: false,
        output: "",
        error: String(e),
        durationMs: Date.now() - s,
      };
    }
  },
};

const esp32_send_commandTool: Tool = {
  definition: {
    name: "esp32_send_command",
    description: "Send command to device",
    params: [],
    capabilities: ["network:fetch"],
  },
  execute: async (args, ctx) => {
    const s = Date.now();
    try {
      ctx.logger.info("[esp32-voice] esp32_send_command executed");
      return ok(
        "esp32_send_command",
        { status: "completed", result: "stub" },
        s,
      );
    } catch (e) {
      return {
        toolName: "esp32_send_command",
        success: false,
        output: "",
        error: String(e),
        durationMs: Date.now() - s,
      };
    }
  },
};

const esp32_receive_sensorTool: Tool = {
  definition: {
    name: "esp32_receive_sensor",
    description: "Receive sensor data from device",
    params: [],
    capabilities: ["network:fetch"],
  },
  execute: async (args, ctx) => {
    const s = Date.now();
    try {
      ctx.logger.info("[esp32-voice] esp32_receive_sensor executed");
      return ok(
        "esp32_receive_sensor",
        { status: "completed", result: "stub" },
        s,
      );
    } catch (e) {
      return {
        toolName: "esp32_receive_sensor",
        success: false,
        output: "",
        error: String(e),
        durationMs: Date.now() - s,
      };
    }
  },
};

export async function onLoad(ctx: PluginContext): Promise<void> {
  ctx.logger.info("[cortex-plugin-esp32-voice] Loaded");
}
export async function onUnload(ctx: PluginContext): Promise<void> {
  ctx.logger.info("[cortex-plugin-esp32-voice] Unloading...");
}
export const tools: Tool[] = [
  esp32_connectTool,
  esp32_configure_voiceTool,
  esp32_send_commandTool,
  esp32_receive_sensorTool,
];
