// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [["__tests__/template.marko_0_show#1_Foo#2/setup"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko __tests__/template.marko_0_show#1_Foo#2/setup;b%;<!><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let show = true;
	const Foo = { content: _content_resume("__tests__/template.marko_1*content", (input) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		let open = false;
		_html(`<button id=open>open</button>${_el_mark($scope1_id, "#button/0")}`);
		_if(() => {
			if (open) {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "#text/0", input.content, {}, 0, 0, 0, _write_guard($scope1_reason, 0));
				_scope($scope2_id, {}, "__tests__/template.marko", "5:4");
				return 0;
			}
		}, $scope1_id, "#text/1");
		_script($scope1_id, "__tests__/template.marko_1");
		_scope($scope1_id, { input_content: input?.content }, "__tests__/template.marko", "2:2", { input_content: ["input.content", "2:13"] });
	}, $scope0_id) };
	let count = 1;
	_dynamic_tag($scope0_id, "#text/0", show ? Foo : "div", {}, 8, _content_resume("__tests__/template.marko_3*content", () => {
		const $scope3_id = _scope_id();
		_scope_reason();
		_html(`count ${_text_mark($scope3_id, "#text/0", count, 2)}`);
		_subscribe($count__closures, _scope($scope3_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "8:4"), "__tests__/template.marko_3_count#0:4/subscribe");
	}, $scope0_id));
	_patch_write($scope0_id, "PatchWrite:Foo", Foo, 1);
	_patch_let($scope0_id, "__tests__/template.marko_0_show#1/fill", show);
	_patch_let($scope0_id, "__tests__/template.marko_0_count#4/fill", count);
	_scope($scope0_id, {
		Foo,
		count,
		"ClosureScopes:count/5": $count__closures
	}, "__tests__/template.marko", 0, {
		Foo: "2:9",
		count: "7:6"
	});
}, 1);
