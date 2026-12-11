// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content;D ;<p> </p>",
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D%c%;<b><!>:<!></b>",
	"__tests__/template.marko_2*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_3*content"], "__tests__/template.marko_2_p#0:7/subscribe"]]],
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>",
	"__tests__/template.marko_1*shell": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_4*content",
		"__tests__/template.marko_2*content"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_items = _client_guard($scope0_reason, 1), $wg__input_items = _write_guard($scope0_reason, 1), $wi__input_items = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $p__closures = new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		const $for_content__item_label__closures = new Set();
		const $for_content__item_fail__closures = new Set();
		_filled_guard($scope0_reason, 1) && _patch_write($scope1_id, "PatchMarkedWrite:item_label", item?.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope1_id, "__tests__/template.marko_1_item_label#3/subscribers", "item_label");
		_try($scope1_id, "#text/0", () => {
			const $scope4_reason = _scope_reason();
			const $scope4_id = _scope_id();
			_html(`<p>${_text_mark($scope4_id, "#text/0", item.fail ? boom("x") : "ok", $wg__input_items, $scope0_reason, 1)}</p>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope4_id, "__tests__/template.marko_4_item_fail#1:4/subscribe", $cg__input_items);
			_subscribe(_unfilled_if($scope0_reason, 1) && $for_content__item_fail__closures, _scope($scope4_id, { _: $wi__input_items && _scope_with_id($scope1_id) }, "__tests__/template.marko", "9:4"), $cg__input_items && "__tests__/template.marko_4_item_fail#1:4/subscribe", $wg__input_items);
			$wg__input_items || _resume_branch($scope4_id);
		}, void 0, (err) => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "#text/0", p, (x) => {
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "#text/0", item.label, $wg__input_items, $scope0_reason, 1)}:${_text_mark($scope3_id, "#text/1", x, 2)}</b>`);
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_item_label#1:3/subscribe", $cg__input_items);
				_subscribe(_unfilled_if($scope0_reason, 1) && $for_content__item_label__closures, _scope($scope3_id, {}, "__tests__/template.marko", "12:8"), $cg__input_items && "__tests__/template.marko_3_item_label#1:3/subscribe");
			}, 1, 1);
			_subscribe($p__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "11:6"), "__tests__/template.marko_2_p#0:7/subscribe", 0);
			_resume_branch($scope2_id);
		}, 0, "__tests__/template.marko_2*content");
		_scope($scope1_id, {
			item_label: item?.label,
			_: _scope_with_id($scope0_id),
			"ClosureScopes:item_label/10": $wi__input_items && $for_content__item_label__closures,
			"ClosureScopes:item_fail/11": $wi__input_items && _unfilled_if($scope0_reason, 1) && $for_content__item_fail__closures
		}, "__tests__/template.marko", "8:2", { item_label: ["item.label", "8:6"] });
	}, 0, $scope0_id, "#text/2", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#7/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#8/fill", resolve);
	_scope($scope0_id, {
		p,
		resolve,
		"ClosureScopes:p/9": $p__closures
	}, "__tests__/template.marko", 0, {
		p: "4:6",
		resolve: "5:6"
	});
}, 1);
