// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/0"], input_title);
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/holder.marko
const $template = "<button class=call>call</button>";
const $walks = "0& b";
const $Make_content__title = /*@__PURE__*/ _const("title", ($scope) => _return($scope, $_return($scope)));
const $Make_content__$params = ($scope, $params2) => $Make_content__$temp($scope, $params2[0]);
const $Make_content__$temp = ($scope, $temp) => $Make_content__title($scope, $temp.title);
const $held__script = _script("__tests__/tags/holder.marko/effect/held#2", ($scope) => _debug_el_read($scope["#button/2"]).onclick = $scope.held);
const $held = _fill_resume("__tests__/tags/holder.marko/fill/held#4", /*@__PURE__*/ _fill_let("held/7", $held__script));
const $fn = _var_resume("__tests__/tags/holder.marko/var/fn#1", $held);
const $input_title = ($scope, input_title) => $Make_content__title($scope["#childScope/0"], input_title);
const $input = ($scope, input) => $input_title($scope, input.title);
function $setup($scope) {
	_var($scope, "#childScope/0", $fn);
}
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.title;
};
_resumed[_filled_id("__tests__/tags/holder.marko/fn/$_return#0 title")] = $_return;
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template, $walks, $setup, $input);
