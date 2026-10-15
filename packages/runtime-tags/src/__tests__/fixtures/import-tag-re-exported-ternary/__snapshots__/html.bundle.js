// tags/a.marko
var a_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div>A ${_text_mark($scope0_id, "a", input.x, _write_guard($scope0_reason, 0) * 2)}</div>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// tags/cycle.marko
var cycle_default = _template("e", (input) => {
	_scope_reason();
	_scope_id();
});

// tags/b.marko
var b_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span>B ${_text_mark($scope0_id, "a", input.x, _write_guard($scope0_reason, 0) * 2)}</span>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// tags/more.marko
var more_default = _template("f", (input) => {
	_scope_reason();
	_scope_id();
});

// tags/barrel.marko
var barrel_default = _template("d", (input) => {
	_scope_reason();
	_scope_id();
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let useB = false;
	_dynamic_tag($scope0_id, "a", a_default, { x: 1 }, _content("a0", () => {
		_scope_id();
		_scope_reason();
		_html("Hello");
	}, $scope0_id));
	_html(`<button></button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, { c: useB });
}, 1);
