// tags/make.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = [[]];
_shells({ "__tests__/tags/make.marko": "^__tests__/tags/make.marko," });
var make_default = _template("__tests__/tags/make.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0));
	const $return = _bind_resume(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "__tests__/tags/make.marko/fn/$_return#0", $scope0_id);
	_scope($scope0_id, { input_title: input.title }, "__tests__/tags/make.marko", 0, { input_title: ["input.title"] });
	return $return;
});

// tags/holder.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `${_w0}<button class=call>call</button>`)("");
const $walks$1 = /*@__PURE__*/ ((_w0) => `0${_w0}& b`)("");
const $setup$1 = [
	[],
	["__tests__/tags/holder.marko/effect#1"],
	["#childScope/0>", $setup$2]
];
_shells({ "__tests__/tags/holder.marko": [$setup$1, `;${((_w0) => `0${_w0}& b`)("")};${((_w0) => `${_w0}<button class=call>call</button>`)("")}`] });
var holder_default = _template("__tests__/tags/holder.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_title = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0, $ui__input_title && 1);
	let fn = make_default({ title: input.title });
	$ui__input_title && _var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/tags/holder.marko/var/fn#0");
	_patch_child_end();
	let held = fn;
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/tags/holder.marko/effect#1");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/tags/holder.marko/fill/held#2", held);
	_scope($scope0_id, {
		held,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/holder.marko", 0, { held: "2:6" });
});

// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<output id=out></output><!><!>",
	"__tests__/template.marko/shell#0": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			holder_default({ title: input.title });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_title#1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#0"], $scope0_reason, 0);
	$fg__input_title && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_title#1", "input_title");
	_scope($scope0_id, { input_title: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.title }, "__tests__/template.marko", 0, { input_title: ["input.title"] }) || $fg__input_title && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 1));
}, 1);
