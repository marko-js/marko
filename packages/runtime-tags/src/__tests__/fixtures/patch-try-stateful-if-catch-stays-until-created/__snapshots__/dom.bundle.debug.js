// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
function len(data) {
	return data.label.length;
}
const $catch_content = _content_resume("__tests__/template.marko/content#5", "caught");
const $if_content2__input_data = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_data#4", "input_data/9", ($scope) => _text($scope["#text/0"], len($scope._._._.input_data)), ($scope) => $scope._._._, "__tests__/template.marko/subscribers/input_data#10", 0);
const $if_content2__setup = $if_content2__input_data;
const $try_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#2", "input_title/8", ($scope) => _text($scope["#text/0"], $scope._._.input_title), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_title#9", 0);
const $try_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	console.log($scope._._.input_title);
}));
const $try_content__setup = ($scope) => {
	$try_content__input_title($scope);
	$try_content__open($scope);
	$try_content__setup__script($scope);
};
const $try_content__if = /*@__PURE__*/ _if("#text/2", "<p> </p>", "D ", $if_content2__setup);
const $try_content__open = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/open#3", "open/10", ($scope) => $try_content__if($scope, $scope._._.open ? 0 : 1), ($scope) => $scope._._);
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<h2> </h2><button>log</button><!><!>", "D l b%", $try_content__setup, 0, $catch_content);
const $if_content__setup = $if_content__try;
const $open__closure = /*@__PURE__*/ _closure($try_content__open);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#6", /*@__PURE__*/ _fill_let("open/7", $open__closure));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_title($scope, input.title);
	$input_data($scope, input.data);
};
const $input_title__closure = /*@__PURE__*/ _closure($try_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
const $input_data__closure = /*@__PURE__*/ _closure($if_content2__input_data);
const $input_data = /*@__PURE__*/ _const("input_data", $input_data__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
