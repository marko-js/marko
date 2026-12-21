// template.marko
const $D_content__walks = "b%b b";
const $D_content__template = "<!><!><button>t</button>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<p> </p>`)($D_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&D l`)($D_content__walks);
const $if_content__c = /*@__PURE__*/ _register("__tests__/template.marko/setup/c#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => {
	_html($scope, $scope._.c, "#text/0");
	_html($scope, $scope._.c, "#text/1");
	_text($scope["#text/2"], $scope._.c);
	_attr($scope["#section/3"], "title", $scope._.c);
}));
const $if_content__setup = $if_content__c;
const $D_content__if = /*@__PURE__*/ _if("#text/0", "<div> </div><p> <b></b> </p><section></section>", "D lD c l ", $if_content__setup);
const $D_content__open = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/open#2", "open/6", ($scope) => $D_content__if($scope, $scope._.open ? 0 : 1));
const $D_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope._, !$scope._.open);
}));
const $D_content__setup = ($scope) => {
	$D_content__open($scope);
	$D_content__setup__script($scope);
};
const $D_content__tag_input_c = /*@__PURE__*/ _const("c", $if_content__c);
const $D_content__$params = ($scope, $params2) => $D_content__$temp($scope, $params2[0]);
const $D_content__$temp = ($scope, $temp) => $D_content__tag_input_c($scope, $temp.c);
const $open__closure = /*@__PURE__*/ _closure($D_content__open);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#3", /*@__PURE__*/ _fill_let("open/5", $open__closure));
function $setup($scope) {
	$scope["#childScope/0"]._ = $scope;
	$D_content__setup($scope["#childScope/0"]);
	$D_content__tag_input_c($scope["#childScope/0"], "<i>x</i>");
	$open($scope, true);
}
const $input_x = ($scope, input_x) => _text($scope["#text/1"], input_x);
const $input = ($scope, input) => $input_x($scope, input.x);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
