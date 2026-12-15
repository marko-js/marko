// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function len(data) {
	return data.label.length;
}
const $setup$1 = [[]];
_shells({
	"__tests__/tags/panel.marko": "__tests__/tags/panel.marko;b%;<!><!><!>",
	"__tests__/tags/panel.marko_1*shell": "__tests__/tags/panel.marko_1*shell;D ;<p> </p>"
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_open = _unfilled_if($scope0_reason, 0), $fg__input_data = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.open) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "#text/0", len(input.data), _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/panel.marko_1_input_data#0:4/setup");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/tags/panel.marko_1*shell"], $scope0_reason, 0);
	$fg__input_data && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/panel.marko_1_input_data#0:4/setup", "input_data");
	_scope($scope0_id, { input_data: _write_if($scope0_reason, 0) && ($ui__input_open || _unfilled_if($scope0_reason, 1)) && input.data }, "__tests__/tags/panel.marko", 0, { input_data: ["input.data"] }) || $fg__input_data && $ui__input_open && _patch_write($scope0_id, "PatchMarkedWrite:input_data", input.data, !_server_guard($scope0_reason, 1));
});

// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_2*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content": [[
		["__tests__/template.marko_1_open#0:5/subscribe"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`],
	"__tests__/template.marko": [$setup, "; b%;<button>toggle</button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_data = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_data__closures = new Set();
	const $open__closures = new Set();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_set_scope_reason(2 | _updates_from($scope0_reason, 0) << 3);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		panel_default({
			open,
			data: input.data
		});
		_patch_child_end();
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_data#0:4/subscribe", $cg__input_data);
		_subscribe($open__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_data__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "3:2"), $cg__input_data && "__tests__/template.marko_1_input_data#0:4/subscribe", 0), "__tests__/template.marko_1_open#0:5/subscribe", 0);
		_resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("caught");
	}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_open#5/fill", open);
	_scope($scope0_id, {
		open,
		"ClosureScopes:input_data/6": _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_data__closures,
		"ClosureScopes:open/7": $open__closures
	}, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
