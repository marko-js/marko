// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
function len(data) {
	return data.label.length;
}
const $catch_content = _content_resume("__tests__/template.marko/content#3", "caught");
const $if_content__input_data = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_data#2", "input_data/6", ($scope) => _text($scope["#text/0"], len($scope._._.input_data)), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_data#6", 0);
const $if_content__setup = $if_content__input_data;
const $try_content__if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content__setup);
const $try_content__open = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/open#1", "open/7", ($scope) => $try_content__if($scope, $scope._.open ? 0 : 1));
const $try_content__setup = $try_content__open;
const $open__closure = /*@__PURE__*/ _closure($try_content__open);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#4", /*@__PURE__*/ _fill_let("open/5", $open__closure));
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_data($scope, input.data);
const $input_data__closure = /*@__PURE__*/ _closure($if_content__input_data);
const $input_data = /*@__PURE__*/ _const("input_data", $input_data__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
