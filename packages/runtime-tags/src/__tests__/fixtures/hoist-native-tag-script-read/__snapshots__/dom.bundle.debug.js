// template.marko
const $template = "<div></div>";
const $walks = " b";
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	_debug_el_read($scope["#div/0"]).innerHTML = "Hello World";
	_debug_el_read($scope["#div/0"]).classList.add("optional");
});
const $setup = $setup__script;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", $setup);
