// tags/counter.marko
var counter_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	return input.value;
});

// template.marko
function getCounter() {
	return counter_default;
}
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $getCounter_scope = _peek_scope_id();
	let x = _dynamic_tag($scope0_id, "a", getCounter(), { value: 1 });
	_var($scope0_id, "b", $getCounter_scope, "a0");
	_html(`<span>${_text_mark($scope0_id, "c", x)}</span>`);
	_scope($scope0_id, {});
}, 1);
