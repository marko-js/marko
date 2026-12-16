// tags/theme.marko
var theme_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("b0", () => {
		const $scope1_id = _scope_id();
		const $return = { name: "dark" };
		_scope($scope1_id, {});
		return $return;
	});
	let theme = _shared_return($shared);
	_shared_var($scope0_id, "c", $shared, "b1");
	_shared_scope($scope0_id, "b", $shared);
	_html(`<span>${_escape(theme.name)}</span>`);
	_scope($scope0_id, {});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	theme_default({});
	_if(() => {}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_html(`<button>show</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {});
}, 1);
