// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D%c%;<b><!>:<!></b>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>",
	"__tests__/template.marko_1*shell": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"], "__tests__/template.marko_1_p#0:7/setup"]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_items = _client_guard($scope0_reason, 1), $wi__input_items = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		const $for_content__item_label__closures = new Set();
		_await($scope1_id, "#text/0", p, (x) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "#text/0", item.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}:${_text_mark($scope2_id, "#text/1", x, 2)}</b>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_item_label#1:3/subscribe", $cg__input_items);
			_subscribe(_unfilled_if($scope0_reason, 1) && $for_content__item_label__closures, _scope($scope2_id, {}, "__tests__/template.marko", "6:4"), $cg__input_items && "__tests__/template.marko_2_item_label#1:3/subscribe");
		}, 1, 1);
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"ClosureScopes:item_label/10": $wi__input_items && _unfilled_if($scope0_reason, 1) && $for_content__item_label__closures
		}, "__tests__/template.marko", "5:2");
	}, "id", $scope0_id, "#text/2", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#7/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#8/fill", resolve);
	_scope($scope0_id, {
		p: $wi__input_items && p,
		resolve
	}, "__tests__/template.marko", 0, {
		p: "1:6",
		resolve: "2:6"
	});
}, 1);
