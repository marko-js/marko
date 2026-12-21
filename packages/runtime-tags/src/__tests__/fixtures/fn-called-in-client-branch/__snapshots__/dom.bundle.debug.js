// template.marko
const $template = "<!><!><button class=call>call</button>";
const $walks = "b%b b";
const $if_content__x = /*@__PURE__*/ _let("x/1", ($scope) => _text($scope["#text/0"], $scope.x));
const $if_content__get = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__x($scope, $scope._.get()));
const $if_content__setup = $if_content__get;
const $if = /*@__PURE__*/ _if("#text/0", "<output id=out> </output>", "D ", $if_content__setup);
const $on = /*@__PURE__*/ _let("on/5", ($scope) => $if($scope, $scope.on ? 0 : 1));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$on($scope, true);
}));
function $setup($scope) {
	$on($scope, false);
	$setup__script($scope);
}
const $get2 = /*@__PURE__*/ _const("get", $if_content__get);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => $get2($scope, $get($scope)));
const $input = ($scope, input) => $input_title($scope, input.title);
const $get = ($scope) => () => "v:" + $scope.input_title;
_resumed["__tests__/template.marko/fn/$get#0"] = $get;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
