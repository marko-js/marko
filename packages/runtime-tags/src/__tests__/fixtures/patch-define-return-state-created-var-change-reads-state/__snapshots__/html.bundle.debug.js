// template.marko
const $template = "<!><!><button class=inc> </button>";
const $walks = "b%b D l";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;b%b D ;<!><!><button class=inc> </button>",
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell >#childScope/0>__tests__/template.marko_1_n#0:6/subscribe!__tests__/template.marko_2;0&D l ;<span> </span><button class=set>set</button>"
});
_stateful_return("__tests__/template.marko_1*content");
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $n__closures = new Set();
	let n = 1;
	const Thing = { content: _content("__tests__/template.marko_1*content", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const $return = n;
		const $valueChange2 = _resume_scoped(function(v) {
			n = n + v;
		}, "__tests__/template.marko_1/valueChange", $scope1_id) || void 0;
		_subscribe($n__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"#TagVariableChange": $valueChange2
		}, "__tests__/template.marko", "2:2"), "__tests__/template.marko_1_n#0:6/subscribe", 0);
		_resume_branch($scope1_id);
		return $return;
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0, 1, $scope0_id);
			let value = Thing.content({});
			_var($scope2_id, "#scopeOffset/1", $childScope, "__tests__/template.marko_2_value#4/var");
			_patch_child_end($childScope, $scope0_id);
			_html(`<span>${_text_mark($scope2_id, "#text/2", value)}</span><button class=set>set</button>${_el_mark($scope2_id, "#button/3")}`);
			_script($scope2_id, "__tests__/template.marko_2");
			_scope($scope2_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "5:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_2*shell"], $scope0_reason, 0);
	_html(`<button class=inc>${_text_mark($scope0_id, "#text/2", n)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_n#6/fill", n);
	_scope($scope0_id, {
		n,
		"ClosureScopes:n/7": $n__closures
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
