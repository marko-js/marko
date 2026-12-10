// template.marko
const $Thing_content__walks = " D%c%l";
const $Thing_content__template = "<button class=own><!>:<!></button>";
const $template = "<!><!><button class=inc>inc</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;b%b ;<!><!><button class=inc>inc</button>",
	"__tests__/template.marko_2*shell": `__tests__/template.marko_2*shell >#childScope/0>__tests__/template.marko_1_n#0:5/subscribe!>#childScope/0>__tests__/template.marko_1;${/*@__PURE__*/ ((_w0) => `0${_w0}&D l`)($Thing_content__walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<span> </span>`)($Thing_content__template)}`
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
		let m = 10;
		_html(`<button class=own>${_text_mark($scope1_id, "#text/1", n)}:${_text_mark($scope1_id, "#text/2", m, 2)}</button>${_el_mark($scope1_id, "#button/0")}`);
		const $return = m;
		_script($scope1_id, "__tests__/template.marko_1");
		_patch_let($scope1_id, "__tests__/template.marko_1_m#3/fill", m);
		_subscribe($n__closures, _scope($scope1_id, {
			m,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", { m: "3:8" }), "__tests__/template.marko_1_n#0:5/subscribe");
		return $return;
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0, 1, $scope0_id);
			let value = Thing.content({});
			_var($scope2_id, "#scopeOffset/1", $childScope, "__tests__/template.marko_2_value#3/var");
			_patch_child_end($childScope, $scope0_id);
			_html(`<span>${_text_mark($scope2_id, "#text/2", value)}</span>`);
			_scope($scope2_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_2*shell"], $scope0_reason, 0);
	_html(`<button class=inc>inc</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_n#5/fill", n);
	_scope($scope0_id, {
		n,
		"ClosureScopes:n/6": $n__closures
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
