// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<div> </div>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&D l`)(" b");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	_html($scope, counter_default.render({ $global: { renderId: "_" } }).toString(), "#text/1");
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// counter.marko
const $template = "<button></button>";
const $walks = " b";
const $setup__script = _script("__tests__/counter.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	console.log("click");
}));
const $setup = $setup__script;
var counter_default = /*@__PURE__*/ _template("__tests__/counter.marko", $template, " b", $setup);
