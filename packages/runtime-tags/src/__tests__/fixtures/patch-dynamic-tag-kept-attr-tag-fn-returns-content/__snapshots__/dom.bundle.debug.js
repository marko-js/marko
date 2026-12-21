// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_as($scope["#childScope/0"], keep_default);
}
const $input_note = ($scope, input_note) => $input_note$1($scope["#childScope/0"], input_note);
const $input = ($scope, input) => $input_note($scope, input.note);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/keep.marko
const $template$1 = "<!><!><!><!>";
const $walks$1 = "b%b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__shown_body = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.shown_body));
const $if_content__setup = $if_content__shown_body;
const $for_content__setup__script = _script("__tests__/tags/keep.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$shown($scope._, $scope._.shown ? null : { body: $scope.row_onShow() });
}));
const $for_content__setup = $for_content__setup__script;
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $for_content__row = ($scope, row) => {
	$for_content__row_onShow($scope, row?.onShow);
	$for_content__dynamicTag($scope, row);
};
const $for_content__$params = ($scope, row) => $for_content__row($scope, row);
const $for_content__row_onShow = /*@__PURE__*/ _const("row_onShow");
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $shown = /*@__PURE__*/ _fill("__tests__/tags/keep.marko/fill/shown#1", /*@__PURE__*/ _fill_let("shown/5", ($scope) => {
	$shown_body($scope, $scope.shown?.body);
	$if($scope, $scope.shown ? 0 : 1);
}));
const $shown_body = /*@__PURE__*/ _const("shown_body", $if_content__shown_body);
function $setup$1($scope) {
	$shown($scope, null);
}
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<button><!></button>", " D%", $for_content__setup, $for_content__$params);
const $input_row = ($scope, input_row) => $for($scope, [input_row]);
const $input$1 = ($scope, input) => $input_row($scope, input.row);
var keep_default = /*@__PURE__*/ _template("__tests__/tags/keep.marko", $template$1, $walks$1, $setup$1, $input$1);

// tags/menu.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $row_content = _content_resume("__tests__/tags/menu.marko/content#3", "row");
const $Body_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/tags/menu.marko/subscribe/input_note#2", "input_note/7", ($scope) => _text($scope["#text/0"], $scope._.input_note), 0, "__tests__/tags/menu.marko/subscribers/input_note#5", 0);
const $Body_content__setup = $Body_content__input_note;
const $Body_content = /*@__PURE__*/ _content("__tests__/tags/menu.marko/content#1", "<b> </b>", "D ", $Body_content__setup);
_content_closures_resume($Body_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_as__OR__Body = /*@__PURE__*/ _or_setup("__tests__/tags/menu.marko/setup/input_as+Body#4", 6, ($scope) => $dynamicTag($scope, $scope.input_as, ($_) => {
	let $row;
	forOf([$scope.Body], (body) => $row = attrTags($row, {
		onShow: $onShow({ "body/8": body }),
		content: $row_content($scope)
	}));
	return { row: $row };
}));
const $Body = /*@__PURE__*/ _const("Body", $input_as__OR__Body);
function $setup($scope) {
	$Body($scope, { content: $Body_content($scope) });
}
const $input_as = /*@__PURE__*/ _const("input_as", $input_as__OR__Body);
const $input = ($scope, input) => {
	$input_note($scope, input.note);
	$input_as($scope, input.as);
};
const $input_note__closure = /*@__PURE__*/ _closure($Body_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
const $onShow = ($locals) => function() {
	return $locals["body/8"];
};
_resumed["__tests__/tags/menu.marko/fn/$onShow#0"] = $onShow;
var menu_default = /*@__PURE__*/ _template("__tests__/tags/menu.marko", $template, "b%c", $setup, $input);
