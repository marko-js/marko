// tags/cell.marko
var cell_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("b0", () => {
		const $scope1_id = _scope_id();
		const $return = {};
		_scope($scope1_id, {});
		return $return;
	});
	let cell = _shared_return($shared);
	_shared_var($scope0_id, "b", $shared, "b1");
	_shared_scope($scope0_id, "a", $shared);
	const $return2 = cell;
	_scope($scope0_id, {});
	return $return2;
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let first = cell_default({});
	_html(`<button>show</button>${_el_mark($scope0_id, "c")}`);
	_if(() => {}, $scope0_id, "d", 1, 1, 0, 0, 1);
	_script($scope0_id, "a0");
	_scope($scope0_id, { f: first });
}, 1);
