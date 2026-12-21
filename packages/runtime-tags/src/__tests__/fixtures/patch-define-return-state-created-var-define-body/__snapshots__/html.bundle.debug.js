// template.marko
const $Outer_content__walks = "0&D l";
const $Outer_content__template = "<span> </span>";
const $template = "<!><!><button> </button>";
const $walks = "b%b D l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b D ;<!><!><button> </button>",
	"__tests__/template.marko/shell#6": `__tests__/template.marko/shell#6 >#childScope/0>>#childScope/0>__tests__/template.marko/subscribe/n#2;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Outer_content__walks)};${$Outer_content__template}`
});
_stateful_return("__tests__/template.marko/content#1");
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $n__closures = new Set();
	let n = 1;
	const Thing = { content: _content("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const $return = n;
		_subscribe($n__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2"), "__tests__/template.marko/subscribe/n#2", 0);
		_resume_branch($scope1_id);
		return $return;
	}, $scope0_id) };
	const Outer = { content: _content("__tests__/template.marko/content#4", () => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0, 1, $scope0_id);
		let value = Thing.content({});
		_var($scope2_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/value#3");
		_patch_child_end($childScope, $scope0_id);
		_html(`<span>${_text_mark($scope2_id, "#text/2", value)}</span>`);
		_scope($scope2_id, {
			_: $wi__input_show && _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "5:2");
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			const $childScope2 = _peek_scope_id($scope3_id, "#childScope/0", 1, 0, $scope0_id);
			Outer.content({});
			_patch_child_end($childScope2, $scope0_id);
			_scope($scope3_id, {
				_: $wi__input_show && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope2)
			}, "__tests__/template.marko", "9:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#6"], $scope0_reason, 0);
	_html(`<button>${_text_mark($scope0_id, "#text/2", n)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#5", n);
	_scope($scope0_id, {
		n,
		"ClosureScopes:n/7": $n__closures
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
