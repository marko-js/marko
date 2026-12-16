// tags/recursive.marko
const $template$1 = "<!><span> </span>";
const $walks$1 = "bD l";
const $shared_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	_return($scope, 1);
};
const $shared = /*@__PURE__*/ _shared("#shared/1", "__tests__/tags/recursive.marko_0_value#3/var", ($_) => $value, /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1), $shared_content__setup);
const $value = _shared_var_resume("__tests__/tags/recursive.marko_0_value#3/var", ($scope, value) => _text($scope["#text/0"], value), "#shared/1");
const $setup$1 = $shared;
var recursive_default = /*@__PURE__*/ _template("__tests__/tags/recursive.marko", $template$1, $walks$1, $setup$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
