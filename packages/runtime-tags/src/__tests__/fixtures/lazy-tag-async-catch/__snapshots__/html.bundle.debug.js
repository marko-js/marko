// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/child.marko/effect#0");
	_scope($scope0_id, { count }, "__tests__/child.marko", 0, { count: "1:6" });
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush$1, "ready:__tests__/child.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", rejectAfter(new Error("nope"), 1), (v) => {
			const $scope5_id = _scope_id();
			_html(_escape(v));
		}, 0);
	}, void 0, (err) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		$Child_withLoadAssets({});
		_await($scope2_id, "#text/2", resolveAfter("first", 2), (v) => {
			const $scope3_id = _scope_id();
			_html(_escape(v));
		}, 0);
		_await($scope2_id, "#text/3", resolveAfter("caught", 6), (v) => {
			const $scope4_id = _scope_id();
			_html(_escape(v));
		}, 0);
	}, 0, "__tests__/template.marko/content#0");
	_await($scope0_id, "#text/1", resolveAfter("tail", 4), (v) => {
		const $scope6_id = _scope_id();
		_html(_escape(v));
	}, 0);
}, 1);
