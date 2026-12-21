// tags/child.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = [[]];
_shells({ "__tests__/tags/child.marko": "__tests__/tags/child.marko," });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_a = _filled_guard($scope0_reason, 1), $fg__input_b = _filled_guard($scope0_reason, 2), $cg__input_a = _client_guard($scope0_reason, 1), $cg__input_b = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_script($scope0_id, "__tests__/tags/child.marko/effect/input_a+input_b#0", 0, ($fg__input_a || $fg__input_b) && ($cg__input_a || $cg__input_b ? 2 : 1), (($fg__input_a ? " input_a" : "") + ($fg__input_b ? " input_b" : "")).slice(1), (!$cg__input_a || !$cg__input_b) && "__tests__/tags/child.marko/setup/input_a+input_b#1", $scope0_reason, 0);
	_scope($scope0_id, {
		input_a: input.a,
		input_b: input.b
	}, "__tests__/tags/child.marko", 0, {
		input_a: ["input.a"],
		input_b: ["input.b"]
	}) || ($fg__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 1)), $fg__input_b && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#1": [[
		[],
		["__tests__/template.marko/effect#0"],
		["#childScope/2>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => ` D /${_w0}&l`)("")};${/*@__PURE__*/ ((_w0) => `<button class=q> </button>${_w0}`)("")}`],
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4,<p>ok</p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			let q = "q";
			let r = "r";
			_html(`<button class=q>${_text_mark($scope1_id, "#text/1", q)}</button>${_el_mark($scope1_id, "#button/0")}`);
			_set_scope_reason(42);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/2", 0);
			child_default({
				a: q,
				b: r
			});
			_patch_child_end();
			_script($scope1_id, "__tests__/template.marko/effect#0");
			_patch_let($scope1_id, "__tests__/template.marko/fill/q#2", q);
			_patch_let($scope1_id, "__tests__/template.marko/fill/r#3", r);
			_scope($scope1_id, {
				q,
				"#childScope/2": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2", { q: "2:8" });
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<p>ok</p>");
			_write_if($scope0_reason, 0) && _scope($scope2_id, {}, "__tests__/template.marko", "7:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#1", "__tests__/template.marko/shell#4"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
