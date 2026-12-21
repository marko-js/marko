// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let count = 0;
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", resolveAfter(10, 1), (value) => {
			const $scope2_id = _scope_id();
			_html(`<button>${_text_mark($scope2_id, "#text/1", count)}:${_escape(value)}</button>${_el_mark($scope2_id, "#button/0")}`);
			_script($scope2_id, "__tests__/child.marko/effect#0");
			_subscribe($count__closures, _scope($scope2_id, {}, "__tests__/child.marko", "6:4"), "__tests__/child.marko/subscribe/count#1");
		});
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/child.marko", "4:2");
	}, void 0, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("error");
	}, 0, "__tests__/child.marko/content#2");
	_scope($scope0_id, {
		count,
		"ClosureScopes:count/2": $count__closures
	}, "__tests__/child.marko", 0, { count: "3:6" });
	_resume_branch($scope0_id);
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush$1, "ready:__tests__/child.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>before</div>");
	$Child_withLoadAssets({});
}, 1);
