// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	$input_start($scope["#childScope/0"], 5);
};
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/counter-box.marko
const $template = "<span>box <!></span>";
const $walks = "Db%l";
const onChange = $onChange;
const $count = _fill_resume("__tests__/tags/counter-box.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/4", ($scope) => {
	_text($scope["#text/0"], $scope.count);
	_return($scope, $scope.count);
}));
const $input_start = $count;
function $setup($scope) {
	_return_change($scope, onChange);
}
const $input = ($scope, input) => $input_start($scope, input.start);
function $onChange(v) {
	console.log("change", v);
}
_resumed["__tests__/tags/counter-box.marko/fn/$onChange#0"] = $onChange;
var counter_box_default = /*@__PURE__*/ _template("__tests__/tags/counter-box.marko", $template, $walks, /*@__PURE__*/ _debug_return_setup($setup), $input);
