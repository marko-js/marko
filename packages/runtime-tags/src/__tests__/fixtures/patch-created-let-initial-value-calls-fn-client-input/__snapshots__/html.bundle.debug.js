// tags/child.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/child.marko": "__tests__/tags/child.marko;b%;<!><!><!>",
	"__tests__/tags/child.marko/shell#1": "__tests__/tags/child.marko/shell#1 !;D ;<p> </p>"
});
function $f(v) {
	return v;
}
_resume("__tests__/tags/child.marko/fn/$f#0", $f);
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_v = _client_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_v = _filled_guard($scope0_reason, 1), $fg__input_w = _filled_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let x = input.v;
			const f = $f;
			let y = f(x);
			_html(`<p>${_text_mark($scope1_id, "#text/0", y + input.w)}</p>`);
			_patch_write($scope1_id, "PatchWrite:f", f, 1);
			$cg__input_v && _patch_render($scope1_id, "__tests__/tags/child.marko/setup/input_v#3");
			$cg__input_v && _patch_render($scope1_id, "__tests__/tags/child.marko/setup/x+f#5");
			_patch_render($scope1_id, "__tests__/tags/child.marko/setup/input_w+y#6", _filled_guard($scope0_reason, 2) && "^input_w");
			_filled_guard($scope0_reason, 1) && _patch_let($scope1_id, "__tests__/tags/child.marko/fill/y#2", y);
			_scope($scope1_id, {
				f,
				y: _write_if($scope0_reason, 2) && y,
				_: _scope_with_id($scope0_id)
			}, "__tests__/tags/child.marko", "1:2", {
				f: "3:10",
				y: "4:8"
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/tags/child.marko/shell#1"], $scope0_reason, 0);
	$fg__input_v && $cg__input_show && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_v#3", "input_v");
	$fg__input_w && $cg__input_show && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_w#4", "input_w");
	_scope($scope0_id, {
		input_v: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.v,
		input_w: input.w
	}, "__tests__/tags/child.marko", 0, {
		input_v: ["input.v"],
		input_w: ["input.w"]
	}) || ($fg__input_v && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_v", input.v, !_server_guard($scope0_reason, 1)), $fg__input_w && _patch_write($scope0_id, "PatchMarkedWrite:input_w", input.w, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=set>set</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=set>set</button>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let v = input.v;
	_html(`<button class=set>set</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(8 | (_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 2) << 5));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	child_default({
		show: input.show,
		v,
		w: input.w
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko/fill/v#1", v);
	_scope($scope0_id, {
		v,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { v: "1:6" });
}, 1);
