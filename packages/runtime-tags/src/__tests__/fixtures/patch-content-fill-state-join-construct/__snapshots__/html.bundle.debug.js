// tags/frame.marko
const $template$2 = "<div><!></div>";
const $walks$2 = "D%l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/frame.marko": "__tests__/tags/frame.marko;D%;<div><!></div>" });
var frame_default = _template("__tests__/tags/frame.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {}, "__tests__/tags/frame.marko", 0);
});

// tags/card.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<section><h2> </h2>${_w0}</section>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `E l/${_w0}&l`)("D%l");
const $setup$1 = [
	[],
	[],
	["#childScope/1>", $setup$2]
];
_shells({ "__tests__/tags/card.marko": [$setup$1, `;${((_w0) => `E l/${_w0}&l`)("D%l")};${((_w0) => `<section><h2> </h2>${_w0}</section>`)($template$2)}`] });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<section><h2>${_text_mark($scope0_id, "#text/0", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h2>`);
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	frame_default({ content: input.content });
	_patch_child_end();
	_html("</section>");
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/tags/card.marko", 0);
});

// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content __tests__/template.marko_2_count#0:6/subscribe;D%c%c%;<span><!>/<!>/<!></span>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;D%b ;<main><!><button>+</button></main>",
	"__tests__/template.marko_1*shell": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_p = _client_guard($scope0_reason, 0), $cg__input_items = _client_guard($scope0_reason, 1), $ui__input_items = _unfilled_if($scope0_reason, 1), $ui__input_p = _unfilled_if($scope0_reason, 0), $wi__input_items = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let $p_name__closures;
	let count = 0;
	const p = input.p;
	_html("<main>");
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		$p_name__closures ||= new Set();
		const $for_content__item_id__closures = new Set();
		_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		card_default({
			title: item.title,
			content: _content("__tests__/template.marko_2*content", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_html(`<span>${_text_mark($scope2_id, "#text/0", p.name, _write_guard($scope0_reason, 0), $scope0_reason, 0)}/${_text_mark($scope2_id, "#text/1", count, 2)}/${_text_mark($scope2_id, "#text/2", item.id, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</span>`);
				$cg__input_p && _patch_render($scope2_id, "__tests__/template.marko_2_p_name#0:8/subscribe");
				$cg__input_items && _patch_render($scope2_id, "__tests__/template.marko_2_item_id#1:4/subscribe");
				_subscribe(_unfilled_if($scope0_reason, 1) && $for_content__item_id__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $p_name__closures, _subscribe($count__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "5:6"), "__tests__/template.marko_2_count#0:6/subscribe"), $cg__input_p && "__tests__/template.marko_2_p_name#0:8/subscribe"), $cg__input_items && "__tests__/template.marko_2_item_id#1:4/subscribe");
			}, $scope1_id, 0)
		});
		_patch_child_end();
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"ClosureScopes:item_id/11": $wi__input_items && _unfilled_if($scope0_reason, 1) && $for_content__item_id__closures,
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "4:4");
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", $scope0_reason, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#6/fill", count);
	_scope($scope0_id, {
		count,
		p_name: $wi__input_items && ($ui__input_items || $ui__input_p) && p?.name,
		"ClosureScopes:count/9": $count__closures,
		"ClosureScopes:p_name/10": _write_if($scope0_reason, 0) && ($ui__input_p || $ui__input_items) && $p_name__closures
	}, "__tests__/template.marko", 0, {
		count: "1:6",
		p_name: ["p.name", "2:8"]
	}) || _filled_guard($scope0_reason, 0) && $ui__input_items && _patch_write($scope0_id, "PatchMarkedWrite:p_name", p?.name, !_server_guard($scope0_reason, 0)) && $cg__input_items && _patch_subscribers($scope0_id, "__tests__/template.marko_0_p_name#8/subscribers", "p_name");
}, 1);
