// tags/rows.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/rows.marko": "__tests__/tags/rows.marko;b%;<!><!><!>",
	"__tests__/tags/rows.marko/shell#0": "__tests__/tags/rows.marko/shell#0;D ;<em> </em>"
});
var rows_default = _template("__tests__/tags/rows.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_for_of([1, 2], (x) => {
		const $scope1_id = _scope_id(), $ui__input_label = _unfilled_if($scope0_reason, 0);
		_html(`<em>${_text_mark($scope1_id, "#text/0", input.label + x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
		$ui__input_label && _patch_write($scope1_id, "PatchWrite:x", x, 1);
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/rows.marko/setup/input_label+x#1");
		_scope($scope1_id, {
			x: $ui__input_label && x,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
		}, "__tests__/tags/rows.marko", "1:2", { x: "1:6" });
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/rows.marko/shell#0", 0, 0);
	_scope($scope0_id, {}, "__tests__/tags/rows.marko", 0);
});

// template.marko
const $template = "<!><!><button class=l>l</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b ;<!><!><button class=l>l</button>",
	"__tests__/template.marko/shell#2": [[
		["__tests__/template.marko/setup/l#3"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let l = "a";
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			rows_default({ label: l });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	_html(`<button class=l>l</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/l#1", l);
	_scope($scope0_id, { l }, "__tests__/template.marko", 0, { l: "1:6" });
}, 1);
