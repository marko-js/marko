// tags/c.marko
var c_default = _template("d", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = input.start;
	_html(`<button>C ${_text_mark($scope0_id, "b", count, 2)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "d0");
	_scope($scope0_id, { f: count });
});

// tags/b.marko
var b_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span>B ${_text_mark($scope0_id, "a", input.start, _write_guard($scope0_reason, 0) * 2)}</span>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// tags/more.marko
var more_default = _template("e", (input) => {
	_scope_reason();
	_scope_id();
});

// tags/barrel.marko
const B = c_default;
var barrel_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", B, { start: 1 }, 0, 0, 0);
}, 1);
