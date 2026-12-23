// tags/tile.marko
var tile_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "a", String(input.name), _write_guard($scope0_reason, 1))} ${_text_mark($scope0_id, "b", input.id, _write_guard($scope0_reason, 2) * 2)}</p>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// tags/row.marko
var row_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const { name, ...rest } = input;
	_set_scope_reason(_write_guard($scope0_reason, 0) << 1 | _write_guard($scope0_reason, 1) << 3 | _write_guard($scope0_reason, 2) << 5);
	const $childScope = _peek_scope_id();
	tile_default(rest);
	_write_if($scope0_reason, 0) && _scope($scope0_id, { a: _existing_scope($childScope) });
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let name = "Ann";
	_html(`<button>${_text_mark($scope0_id, "b", name)}</button>${_el_mark($scope0_id, "a")}`);
	row_default({ id: 1 });
	_script($scope0_id, "a0");
	_scope($scope0_id, { d: name });
}, 1);
