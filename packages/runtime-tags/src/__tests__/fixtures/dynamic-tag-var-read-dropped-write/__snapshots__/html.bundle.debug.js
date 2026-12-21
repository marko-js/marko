// tags/counter.marko
var counter_default = _template("__tests__/tags/counter.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = input.value;
	return $return;
});

// template.marko
function getCounter() {
	return counter_default;
}
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $getCounter_scope = _peek_scope_id();
	let x = _dynamic_tag($scope0_id, "#text/0", getCounter(), { value: 1 }, 0, 0, 1, 1);
	_var($scope0_id, "#scopeOffset/1", $getCounter_scope, "__tests__/template.marko/var/x#0");
	_html(`<span>${_text_mark($scope0_id, "#text/2", x)}</span>`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
