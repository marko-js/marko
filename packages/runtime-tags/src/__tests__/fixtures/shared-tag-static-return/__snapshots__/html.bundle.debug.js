// tags/theme.marko
var theme_default = _template("__tests__/tags/theme.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("__tests__/tags/theme.marko_0_#shared#1/shared", () => {
		const $scope1_id = _scope_id();
		const theme = { name: "dark" };
		const $return = theme;
		_scope($scope1_id, {}, "__tests__/tags/theme.marko", "1:2");
		return $return;
	});
	let theme = _shared_return($shared);
	_shared_var($scope0_id, "#scopeOffset/2", $shared, "__tests__/tags/theme.marko_0_theme#3/var");
	_shared_scope($scope0_id, "#shared/1", $shared);
	_html(`<span>${_escape(theme.name)}</span>`);
	_scope($scope0_id, {}, "__tests__/tags/theme.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = false;
	theme_default({});
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			theme_default({});
			_scope($scope1_id, {}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_html(`<button>show</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
