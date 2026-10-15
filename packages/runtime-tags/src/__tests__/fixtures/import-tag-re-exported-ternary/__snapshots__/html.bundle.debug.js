// tags/a.marko
var a_default = _template("__tests__/tags/a.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div>A ${_text_mark($scope0_id, "#text/0", input.x, _write_guard($scope0_reason, 0) * 2)}</div>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/a.marko", 0);
});

// tags/cycle.marko
var cycle_default = _template("__tests__/tags/cycle.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
});

// tags/b.marko
var b_default = _template("__tests__/tags/b.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span>B ${_text_mark($scope0_id, "#text/0", input.x, _write_guard($scope0_reason, 0) * 2)}</span>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/b.marko", 0);
});

// tags/more.marko
var more_default = _template("__tests__/tags/more.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
});

// tags/barrel.marko
var barrel_default = _template("__tests__/tags/barrel.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let useB = false;
	_dynamic_tag($scope0_id, "#text/0", useB ? b_default : a_default, { x: 1 }, _content("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html("Hello");
	}, $scope0_id));
	_html(`<button></button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { useB }, "__tests__/template.marko", 0, { useB: "3:6" });
}, 1);
