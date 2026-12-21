// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button class=child>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/child.marko/effect#0");
	_scope($scope0_id, {
		input_shared: input.shared,
		count
	}, "__tests__/child.marko", 0, {
		input_shared: ["input.shared"],
		count: "5:6"
	});
});

// template.marko
const cache = { n: 1 };
function getShared() {
	return cache;
}
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush$1, "ready:__tests__/child.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	$Child_withLoadAssets({ shared: getShared() });
	_try($scope0_id, "#text/2", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", resolveAfter("done", 1), (v) => {
			const $scope3_id = _scope_id();
			_html(_escape(v));
		}, 0);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		const shared = getShared();
		let count = 0;
		_html(`<button class=placeholder>${_text_mark($scope2_id, "#text/1", count)}</button>${_el_mark($scope2_id, "#button/0")}`);
		_script($scope2_id, "__tests__/template.marko/effect#1");
		_scope($scope2_id, {
			shared,
			count
		}, "__tests__/template.marko", "11:4", {
			shared: "12:12",
			count: "13:10"
		});
	}, void 0, "__tests__/template.marko/content#0");
}, 1);
