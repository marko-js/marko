// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_title = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_title#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_title$1($scope["#childScope/0"], $scope._.input_title)));
const $if_content__setup = ($scope) => {
	$if_content__input_title._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_title($scope, input.title);
};
const $input_title = /*@__PURE__*/ _const("input_title", $if_content__input_title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/make.marko
const $template = "<button class=call>call</button>";
const $walks = " b";
const $go2 = _fill_resume("__tests__/tags/make.marko/fill/go#2", /*@__PURE__*/ _fill_let("go/4"));
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => $go2($scope, $go($scope)));
const $setup__script = _script("__tests__/tags/make.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.go();
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_title($scope, input.title);
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_resumed["__tests__/tags/make.marko/fn/$go#0"] = $go;
var make_default = /*@__PURE__*/ _template("__tests__/tags/make.marko", $template, " b", $setup, $input);
