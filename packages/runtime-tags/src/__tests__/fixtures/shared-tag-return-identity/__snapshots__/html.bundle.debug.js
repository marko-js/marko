// tags/cell.marko
var cell_default = _template("__tests__/tags/cell.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("__tests__/tags/cell.marko_0_#shared#0/shared", () => {
		const $scope1_id = _scope_id();
		const $return = {};
		_scope($scope1_id, {}, "__tests__/tags/cell.marko", "1:2");
		return $return;
	});
	let cell = _shared_return($shared);
	_shared_var($scope0_id, "#scopeOffset/1", $shared, "__tests__/tags/cell.marko_0_cell#2/var");
	_shared_scope($scope0_id, "#shared/0", $shared);
	const $return2 = cell;
	_scope($scope0_id, {}, "__tests__/tags/cell.marko", 0);
	return $return2;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = false;
	let first = cell_default({});
	_html(`<button>show</button>${_el_mark($scope0_id, "#button/2")}`);
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			let second = cell_default({});
			_html(`<output>${first === second ? "same" : "different"}</output>`);
			_scope($scope1_id, {}, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/3", 1, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { first }, "__tests__/template.marko", 0, { first: "2:7" });
}, 1);
