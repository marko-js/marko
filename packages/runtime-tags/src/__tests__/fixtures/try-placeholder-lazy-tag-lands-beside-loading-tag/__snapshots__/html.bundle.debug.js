// first.marko
var first_default = _template("__tests__/first.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<span class=first>first</span>");
});

// second.marko
var second_default = _template("__tests__/second.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<span class=second>second</span>");
});

// template.marko
const $First_withLoadAssets = withLoadAssets(() => first_default, "__tests__/first.marko", flush, "ready:__tests__/first.marko");
const $Second_withLoadAssets = withLoadAssets(() => second_default, "__tests__/second.marko", flush, "ready:__tests__/second.marko", [{
	type: "on-click",
	selector: "#load"
}]);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = new Set();
	let show = false;
	_html(`<button id=show>show</button>${_el_mark($scope0_id, "#button/0")}<button id=load>load</button>`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (show) {
				const $scope3_id = _scope_id();
				$First_withLoadAssets({});
				$Second_withLoadAssets({});
				_scope($scope3_id, {}, "__tests__/template.marko", "9:4");
				return 0;
			}
		}, $scope1_id, "#text/0");
		_subscribe($show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:2"), "__tests__/template.marko/subscribe/show#1");
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko/content#2");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { "ClosureScopes:show/3": $show__closures }, "__tests__/template.marko", 0);
}, 1);
