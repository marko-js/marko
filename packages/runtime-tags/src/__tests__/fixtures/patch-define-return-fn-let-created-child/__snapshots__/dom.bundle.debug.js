// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_title = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_title#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_title$1($scope["#childScope/0"], $scope._.input_title)));
const $if_content__setup = ($scope) => {
	$if_content__input_title._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_title($scope, input.title);
};
const $input_title = /*@__PURE__*/ _const("input_title", $if_content__input_title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/holder.marko
const $template = "<button class=call>call</button>";
const $walks = "0& b";
const $Make_content__title = /*@__PURE__*/ _const("title", ($scope) => _return($scope, $_return($scope)));
const $Make_content__$params = ($scope, $params2) => $Make_content__$temp($scope, $params2[0]);
const $Make_content__$temp = ($scope, $temp) => $Make_content__title($scope, $temp.title);
const $held = _fill_resume("__tests__/tags/holder.marko/fill/held#4", /*@__PURE__*/ _fill_let("held/7"));
const $fn = _var_resume("__tests__/tags/holder.marko/var/fn#1", $held);
const $input_title = ($scope, input_title) => $Make_content__title($scope["#childScope/0"], input_title);
const $setup__script = _script("__tests__/tags/holder.marko/effect#2", ($scope) => _on($scope["#button/2"], "click", function() {
	$scope.held();
}));
function $setup($scope) {
	_var($scope, "#childScope/0", $fn);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_title($scope, input.title);
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.title;
};
_resumed[_filled_id("__tests__/tags/holder.marko/fn/$_return#0 title")] = $_return;
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template, $walks, $setup, $input);
