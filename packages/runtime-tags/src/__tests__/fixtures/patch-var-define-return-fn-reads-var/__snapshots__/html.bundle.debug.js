// template.marko
const $template = "<button> </button>";
const $walks = "0& D l";
const $setup = [[], ["__tests__/template.marko/effect#2"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#2;0& D ;<button> </button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const A = { content: _content("__tests__/template.marko/content#3", ({ calc }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		const $return = calc;
		return $return;
	}, $scope0_id) };
	let s = 0;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0, 1);
	let v = A.content({ calc: _resume_scoped(function() {
		return s + typeof v;
	}, "__tests__/template.marko/fn/$calc#0", $scope0_id) });
	_var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/v#1");
	_patch_child_end();
	_html(`<button>${_text_mark($scope0_id, "#text/3", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_patch_let($scope0_id, "__tests__/template.marko/fill/s#4", s);
	_scope($scope0_id, {
		s,
		v,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		s: "4:6",
		v: "5:4"
	});
}, 1);
