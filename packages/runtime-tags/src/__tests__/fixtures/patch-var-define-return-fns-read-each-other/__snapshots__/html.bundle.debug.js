// template.marko
const $template = "<button> </button>";
const $walks = "0&0& D l";
const $setup = [[], ["__tests__/template.marko/effect#3"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#3;0&0& D ;<button> </button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $b_getter = _hoist($scope0_id, "__tests__/template.marko/getter/b#0");
	const A = { content: _content("__tests__/template.marko/content#4", ({ calc }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		const $return = calc;
		return $return;
	}, $scope0_id) };
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	let a = A.content({ calc: _resume_scoped(function() {
		return typeof $b_getter;
	}, "__tests__/template.marko/fn/$calc#1", $scope0_id) });
	_patch_child_end();
	_set_scope_reason(0);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/2", 1);
	let b = A.content({ calc: _resume_scoped(function() {
		return typeof a;
	}, "__tests__/template.marko/fn/$calc2#2", $scope0_id) });
	_patch_child_end();
	_html(`<button>${_text_mark($scope0_id, "#text/5", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope0_id, "#button/4")}`);
	_script($scope0_id, "__tests__/template.marko/effect#3");
	_patch_write($scope0_id, "PatchWrite:a", a, 1);
	_patch_write($scope0_id, "PatchWrite:b", b, 1);
	_scope($scope0_id, {
		a,
		b,
		"#childScope/0": _existing_scope($childScope),
		"#childScope/2": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		a: "4:4",
		b: "5:4"
	});
	_debug_assert_hoist(b);
}, 1);
