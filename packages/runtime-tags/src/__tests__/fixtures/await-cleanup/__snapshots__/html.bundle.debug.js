// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = new Set();
	let show = 1;
	_html(`<button></button>${_el_mark($scope0_id, "#button/0")}<div id=one>Fail</div><div id=two>Fail</div>`);
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_try($scope1_id, "#text/0", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "#text/0", resolveAfter(0, 1), () => {
					const $scope3_id = _scope_id();
					_html(_text_mark($scope3_id, "#text/0", show));
					_script($scope3_id, "__tests__/template.marko/effect#1");
					_subscribe($show__closures, _scope($scope3_id, {}, "__tests__/template.marko", "9:5"), "__tests__/template.marko/subscribe/show#2");
				});
				_await($scope2_id, "#text/1", resolveAfter(0, 1), () => {
					const $scope5_id = _scope_id();
					_script($scope5_id, "__tests__/template.marko/effect#4", 0);
					_resume_branch($scope5_id);
				}, 0);
				_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "7:3");
			}, () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_html("loading...");
			}, void 0, "__tests__/template.marko/content#3");
			_scope($scope1_id, {}, "__tests__/template.marko", "6:1");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { "ClosureScopes:show/3": $show__closures }, "__tests__/template.marko", 0);
}, 1);
