// fail.marko
var fail_default = _template("__tests__/fail.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<span>child</span>");
});

// template.marko
const $Fail_withLoadAssets = withLoadAssets(() => fail_default, "__tests__/fail.marko", flush$1, "ready:__tests__/fail.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = new Set();
	let show = false;
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (show) {
				const $scope3_id = _scope_id();
				$Fail_withLoadAssets({});
				_scope($scope3_id, {}, "__tests__/template.marko", "7:4");
				return 0;
			}
		}, $scope1_id, "#text/0");
		_await($scope1_id, "#text/1", resolveAfter("ok", 2), (value) => {
			const $scope4_id = _scope_id();
			let count = 0;
			_html(`<button>${_escape(value)} ${_text_mark($scope4_id, "#text/2", count, 2)}</button>${_el_mark($scope4_id, "#button/0")}`);
			_script($scope4_id, "__tests__/template.marko/effect#3");
			_scope($scope4_id, { count }, "__tests__/template.marko", "8:4", { count: "9:10" });
		});
		_subscribe($show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2"), "__tests__/template.marko/subscribe/show#1");
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("loading");
	}, void 0, "__tests__/template.marko/content#2");
	_script($scope0_id, "__tests__/template.marko/effect#0", 0);
	_scope($scope0_id, { "ClosureScopes:show/2": $show__closures }, "__tests__/template.marko", 0);
	_resume_branch($scope0_id);
}, 1);
