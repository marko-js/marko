// tags/tile.marko
var tile_default = _template("__tests__/tags/tile.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "#text/0", String(input.name), _write_guard($scope0_reason, 1))} ${_text_mark($scope0_id, "#text/1", input.id, _write_guard($scope0_reason, 2) * 2)}</p>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/tile.marko", 0);
});

// tags/row.marko
var row_default = _template("__tests__/tags/row.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const { name, ...rest } = input;
	_set_scope_reason(_write_guard($scope0_reason, 0) << 1 | _write_guard($scope0_reason, 1) << 3 | _write_guard($scope0_reason, 2) << 5);
	const $childScope = _peek_scope_id();
	tile_default(rest);
	_write_if($scope0_reason, 0) && _scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/row.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let name = "Ann";
	_html(`<button>${_text_mark($scope0_id, "#text/1", name)}</button>${_el_mark($scope0_id, "#button/0")}`);
	row_default({ id: 1 });
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { name }, "__tests__/template.marko", 0, { name: "1:6" });
}, 1);
