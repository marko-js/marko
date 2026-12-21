// tags/pick.marko
const $template$1 = "<button>pick</button>";
const $walks$1 = " b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/pick.marko": "__tests__/tags/pick.marko; ;<button>pick</button>" });
var pick_default = _template("__tests__/tags/pick.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_onPick = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<button>pick</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/pick.marko/effect/input_onPick#0", 1, $fg__input_onPick);
	_scope($scope0_id, { input_onPick: input.onPick }, "__tests__/tags/pick.marko", 0, { input_onPick: ["input.onPick"] }) || $fg__input_onPick && _patch_write($scope0_id, "PatchMarkedWrite:input_onPick", input.onPick, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output> </output>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D l/${_w0}&`)(" b");
const $setup = [
	[],
	[],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `D l/${_w0}&`)(" b")};${((_w0) => `<output> </output>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<output>${_text_mark($scope0_id, "#text/0", n)}</output>`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	pick_default({ onPick: input.mode === "a" ? _bind_resume(() => {
		n += 1;
	}, "__tests__/template.marko/fn/$onPick#0", $scope0_id) : _bind_resume(() => {
		n += 10;
	}, "__tests__/template.marko/fn/$onPick2#1", $scope0_id) });
	_patch_child_end();
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#2", n);
	_scope($scope0_id, {
		n,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
