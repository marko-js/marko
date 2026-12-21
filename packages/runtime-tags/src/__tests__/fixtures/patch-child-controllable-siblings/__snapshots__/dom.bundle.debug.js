// tags/counter/index.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $if_content__count = /*@__PURE__*/ _fill_let_change("__tests__/tags/counter/index.marko/fill/count#2", "count/2", ($scope) => _text($scope["#text/0"], $scope.count));
const $if_content__input_onCount = /*@__PURE__*/ _register("__tests__/tags/counter/index.marko/setup/input_onCount#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__count($scope, 0, $scope._.input_onCount)));
const $if_content__setup__script = _script("__tests__/tags/counter/index.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$if_content__count($scope, +$scope.count + 1);
}));
const $if_content__setup = ($scope) => {
	$if_content__input_onCount._($scope);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<span>Seen <!></span><button>+</button>", "Db%l ", $if_content__setup);
const $input_show$1 = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_show$1($scope, input.show);
	$input_onCount($scope, input.onCount);
};
const $input_onCount = /*@__PURE__*/ _const("input_onCount", $if_content__input_onCount);
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter/index.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<main><h1> </h1><p>First <!> Second <!></p>${_w0}${_w1}</main>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `E lDb%c%l/${_w0}&/${_w1}&l`)("b%c", "b%c");
const $first = _let("first/9", ($scope) => _text($scope["#text/1"], $scope.first));
const $second = _let("second/10", ($scope) => _text($scope["#text/2"], $scope.second));
function $setup($scope) {
	$input_onCount($scope["#childScope/3"], $onCount($scope));
	$input_onCount($scope["#childScope/4"], $onCount2($scope));
	$first($scope, 0);
	$second($scope, 0);
}
const $input_title = ($scope, input_title) => _text($scope["#text/0"], input_title);
const $input_show = ($scope, input_show) => {
	$input_show$1($scope["#childScope/3"], input_show);
	$input_show$1($scope["#childScope/4"], input_show);
};
const $input = ($scope, input) => {
	$input_title($scope, input.title);
	$input_show($scope, input.show);
};
const $onCount2 = ($scope) => function(next) {
	$second($scope, next * 2);
};
const $onCount = ($scope) => function(next) {
	$first($scope, next);
};
_resumed["__tests__/template.marko/fn/$onCount2#1"] = $onCount2;
_resumed["__tests__/template.marko/fn/$onCount#0"] = $onCount;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
