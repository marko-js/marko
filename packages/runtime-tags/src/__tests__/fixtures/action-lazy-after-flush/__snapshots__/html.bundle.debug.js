// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let [go, pending] = _action($scope0_id, "__tests__/child.marko_0_$pattern#2/action");
	_html(`<button class=go>${_text_mark($scope0_id, "#text/1", pending ? "pending" : "idle")}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/child.marko_0_go#3");
	_scope($scope0_id, { go }, "__tests__/child.marko", 0, { go: "1:10" });
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	let n = 0;
	_html(`<button class=open>open</button>${_el_mark($scope0_id, "#button/0")}<button class=bump>${_text_mark($scope0_id, "#text/2", n)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			$Child_withLoadAssets({});
			_scope($scope1_id, {}, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/3");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { n }, "__tests__/template.marko", 0, { n: "3:6" });
}, 1);
