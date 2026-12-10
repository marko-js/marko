// template.marko
const $template = "<label> </label><input><label> </label><input>";
const $walks = " D l b D l b";
const $a$ = ($scope, a$) => {
	_attr($scope["#label/0"], "for", a$);
	_attr($scope["#input/2"], "id", a$);
};
const $a_ = ($scope, a_) => {
	_attr($scope["#label/3"], "for", a_);
	_attr($scope["#input/5"], "id", a_);
};
function $setup($scope) {
	$a$($scope, _id($scope));
	$a_($scope, _id($scope));
}
const $input_n = ($scope, input_n) => {
	_text($scope["#text/1"], input_n);
	_text($scope["#text/4"], input_n);
};
const $input = ($scope, input) => $input_n($scope, input.n);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
