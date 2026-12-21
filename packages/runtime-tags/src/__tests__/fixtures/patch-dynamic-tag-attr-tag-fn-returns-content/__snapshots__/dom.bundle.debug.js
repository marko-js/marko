// tags/keep.marko
const $template$3 = "<!><!><!><!>";
const $walks$3 = "b%b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__shown_body = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.shown_body));
const $if_content__setup = $if_content__shown_body;
const $for_content__setup__script = _script("__tests__/tags/keep.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$shown($scope._, $scope._.shown ? null : { body: $scope.row_onShow() });
}));
const $for_content__setup = $for_content__setup__script;
const $for_content__dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/1");
const $for_content__row = ($scope, row) => {
	$for_content__row_onShow($scope, row?.onShow);
	$for_content__dynamicTag$1($scope, row);
};
const $for_content__$params$1 = ($scope, row) => $for_content__row($scope, row);
const $for_content__row_onShow = /*@__PURE__*/ _const("row_onShow");
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $shown = /*@__PURE__*/ _fill("__tests__/tags/keep.marko/fill/shown#1", /*@__PURE__*/ _fill_let("shown/5", ($scope) => {
	$shown_body($scope, $scope.shown?.body);
	$if($scope, $scope.shown ? 0 : 1);
}));
const $shown_body = /*@__PURE__*/ _const("shown_body", $if_content__shown_body);
function $setup$3($scope) {
	$shown($scope, null);
}
const $for$1 = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<button><!></button>", " D%", $for_content__setup, $for_content__$params$1);
const $input_row$1 = ($scope, input_row) => $for$1($scope, [input_row]);
const $input$3 = ($scope, input) => $input_row$1($scope, input.row);
var keep_default = /*@__PURE__*/ _template("__tests__/tags/keep.marko", $template$3, $walks$3, $setup$3, $input$3);

// tags/plain.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = ($_) => {};
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $for_content__$params = ($scope, row) => $for_content__dynamicTag($scope, row);
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<i><!></i>", "D%", 0, $for_content__$params);
const $input_row = ($scope, input_row) => $for($scope, [input_row]);
const $input$2 = ($scope, input) => $input_row($scope, input.row);
var plain_default = /*@__PURE__*/ _template("__tests__/tags/plain.marko", $template$2, "b%c", 0, $input$2);

// tags/menu.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $row_content = _content_resume("__tests__/tags/menu.marko/content#1", "row");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_wide__OR__input_item = /*@__PURE__*/ _or_setup("__tests__/tags/menu.marko/setup/input_wide+input_item#2", 5, ($scope) => $dynamicTag($scope, $scope.input_wide ? keep_default : plain_default, ($_) => {
	let $row;
	forOf($scope.input_item, (item) => $row = attrTags($row, {
		onShow: $onShow({ "item/6": item }),
		content: $row_content($scope)
	}));
	return { row: $row };
}));
const $input_wide$1 = /*@__PURE__*/ _const("input_wide", $input_wide__OR__input_item);
const $input_item = /*@__PURE__*/ _const("input_item", $input_wide__OR__input_item);
const $input$1 = ($scope, input) => {
	$input_wide$1($scope, input.wide);
	$input_item($scope, input.item);
};
const $onShow = ($locals) => function() {
	return $locals["item/6"].content;
};
_resumed["__tests__/tags/menu.marko/fn/$onShow#0"] = $onShow;
var menu_default = /*@__PURE__*/ _template("__tests__/tags/menu.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $item_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_note#1", "input_note/5", ($scope) => _text($scope["#text/0"], $scope._.input_note), 0, "__tests__/template.marko/subscribers/input_note#2", 0);
const $item_content__setup = $item_content__input_note;
const $item_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<b> </b>", "D ", $item_content__setup);
_content_closures_resume($item_content);
function $setup($scope) {
	$input_item($scope["#childScope/0"], attrTag({ content: $item_content($scope) }));
}
const $input_wide = ($scope, input_wide) => $input_wide$1($scope["#childScope/0"], input_wide);
const $input = ($scope, input) => {
	$input_wide($scope, input.wide);
	$input_note($scope, input.note);
};
const $input_note__closure = /*@__PURE__*/ _closure($item_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
