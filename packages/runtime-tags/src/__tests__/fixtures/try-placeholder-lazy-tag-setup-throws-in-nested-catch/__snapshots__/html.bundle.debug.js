// child.marko
function fail() {
	throw new Error("setup failed");
}
var child_default = _template("__tests__/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const message = fail();
	_html(`<span class=child>${_escape(message)}</span>`);
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = new Set();
	let show = false;
	_html(`<button>show</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "#text/0", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_if(() => {
				if (show) {
					const $scope5_id = _scope_id();
					$Child_withLoadAssets({});
					_scope($scope5_id, {}, "__tests__/template.marko", "9:6");
					return 0;
				}
			}, $scope2_id, "#text/0");
			_subscribe($show__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "7:4"), "__tests__/template.marko/subscribe/show#1");
		}, void 0, (err) => {
			const $scope4_reason = _scope_reason();
			const $scope4_id = _scope_id();
			_html(`<i>caught ${_text_mark($scope4_id, "#text/0", err.message, _write_guard($scope4_reason, 0) * 2)}</i>`);
			_write_if($scope4_reason, 0) && _scope($scope4_id, {}, "__tests__/template.marko", "8:6");
		}, 0, "__tests__/template.marko/content#3");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2");
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko/content#2");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { "ClosureScopes:show/3": $show__closures }, "__tests__/template.marko", 0);
}, 1);
