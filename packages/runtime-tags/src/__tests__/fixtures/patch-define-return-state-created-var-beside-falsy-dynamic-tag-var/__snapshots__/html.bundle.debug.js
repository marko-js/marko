// template.marko
const $template = "<!><!><button class=n><!>:<!></button>";
const $walks = "b%b D%c%l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b D%c%;<!><!><button class=n><!>:<!></button>",
	"__tests__/template.marko/shell#8": "__tests__/template.marko/shell#8 >#childScope/0>__tests__/template.marko/subscribe/n#5!__tests__/template.marko/effect#3;0&b1bD l ;<!><!><p> </p><button class=c>c</button>"
});
_stateful_return("__tests__/template.marko/content#4");
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_tag = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $n__closures = new Set();
	let n = 1;
	let clicks = 0;
	const Thing = { content: _content("__tests__/template.marko/content#4", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		const $return = n;
		_subscribe($n__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), "__tests__/template.marko/subscribe/n#5", 0);
		_resume_branch($scope2_id);
		return $return;
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0, 1, $scope0_id);
			let a = Thing.content({});
			_var($scope1_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/a#1");
			_patch_child_end($childScope, $scope0_id);
			const $inputtag_scope = _peek_scope_id();
			let el = _dynamic_tag($scope1_id, "#text/2", input.tag, {}, 10, 0, 0, 1, $scope0_reason, 1, 0, void 0, 0, "__tests__/template.marko/var/el#2");
			_var($scope1_id, "#scopeOffset/3", $inputtag_scope, "__tests__/template.marko/var/el#2");
			_html(`<p>${_text_mark($scope1_id, "#text/4", a)}</p><button class=c>c</button>${_el_mark($scope1_id, "#button/5")}`);
			_script($scope1_id, "__tests__/template.marko/effect#3");
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_tag#9");
			_scope($scope1_id, {
				el,
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "6:2", { el: "8:17" });
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#8"], $scope0_reason, 0);
	_html(`<button class=n>${_text_mark($scope0_id, "#text/2", n)}:${_text_mark($scope0_id, "#text/3", clicks, 2)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_tag && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_tag#9", "input_tag");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#6", n);
	_patch_let($scope0_id, "__tests__/template.marko/fill/clicks#7", clicks);
	_scope($scope0_id, {
		input_tag: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.tag,
		n,
		clicks,
		"ClosureScopes:n/11": $n__closures
	}, "__tests__/template.marko", 0, {
		input_tag: ["input.tag"],
		n: "1:6",
		clicks: "2:6"
	}) || $fg__input_tag && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !_server_guard($scope0_reason, 1));
}, 1);
