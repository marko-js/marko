// tags/getter.marko
function $getter() {
	return "hello";
}
_resume("__tests__/tags/getter.marko/fn/$getter#0", $getter);
var getter_default = _template("__tests__/tags/getter.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const getter = $getter;
	const $return = getter;
	return $return;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let get = getter_default({});
	_html(`<div></div>${_el_mark($scope0_id, "#div/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect/get#0");
	_scope($scope0_id, { get }, "__tests__/template.marko", 0, { get: "1:9" });
}, 1);
