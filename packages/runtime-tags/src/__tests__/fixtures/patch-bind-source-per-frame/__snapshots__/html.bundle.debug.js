// template.marko
const $template = "<main><!><!><em> </em></main>";
const $walks = "D%b%bD m";
const $setup = [[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#7"], ["PatchAwaitBody:#text/1", "__tests__/template.marko/shell#9"]]];
_shells({
	"__tests__/template.marko/shell#9": "__tests__/template.marko/shell#9 !__tests__/template.marko/effect/attrs#4; ;<button>two</button>",
	"__tests__/template.marko/shell#7": "__tests__/template.marko/shell#7 !__tests__/template.marko/effect/attrs#1; ;<button>one</button>",
	"__tests__/template.marko": [$setup, ";D%b%bD ;<main><!><!><em> </em></main>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = new Set();
	const $handler2__closures = new Set();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0));
	let count = 0;
	const handler = _bind_resume((event) => event.target.dataset.seen = input.title, "__tests__/template.marko/fn/$handler#0", $scope0_id);
	_html("<main>");
	_await($scope0_id, "#text/0", input.one, () => {
		const $scope1_id = _scope_id(), $ui__input_title = _unfilled_if($scope0_reason, 0);
		const attrs = {
			title: input.title,
			onClick: handler
		};
		_html(`<button${_attrs({
			id: "one",
			...attrs
		}, "#button/0", $scope1_id, "button", 0, $scope0_reason, 0)}>one</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect/attrs#1");
		_unfilled_if($scope0_reason, 0) && $cg__input_title && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_title#2");
		_unfilled_if($scope0_reason, 0) && $cg__input_title && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/handler#3");
		$cg__input_title && _patch_render($scope1_id, "__tests__/template.marko/setup/input_title+handler#8");
		_subscribe($ui__input_title && $handler2__closures, _subscribe($ui__input_title && $input_title__closures, _scope($scope1_id, {}, "__tests__/template.marko", "4:4", { "EventAttributes:#button/0": ["...attrs", "6:25"] }), $cg__input_title && "__tests__/template.marko/subscribe/input_title#2"), $cg__input_title && "__tests__/template.marko/subscribe/handler#3");
	}, 1, 0, 1, $scope0_reason, 1);
	_await($scope0_id, "#text/1", input.two, () => {
		const $scope2_id = _scope_id(), $ui__input_title2 = _unfilled_if($scope0_reason, 0);
		const attrs = {
			title: input.title,
			onClick: handler
		};
		_html(`<button${_attrs({
			id: "two",
			...attrs
		}, "#button/0", $scope2_id, "button", 0, $scope0_reason, 0)}>two</button>${_el_mark($scope2_id, "#button/0")}`);
		_script($scope2_id, "__tests__/template.marko/effect/attrs#4");
		_unfilled_if($scope0_reason, 0) && $cg__input_title && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_title#5");
		_unfilled_if($scope0_reason, 0) && $cg__input_title && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/handler#6");
		$cg__input_title && _patch_render($scope2_id, "__tests__/template.marko/setup/input_title+handler#10");
		_subscribe($ui__input_title2 && $handler2__closures, _subscribe($ui__input_title2 && $input_title__closures, _scope($scope2_id, {
			"ClosureSignalIndex:input_title/10": $wi__input_title && 1,
			"ClosureSignalIndex:handler/11": $wi__input_title && 1
		}, "__tests__/template.marko", "8:4", { "EventAttributes:#button/0": ["...attrs", "10:25"] }), $cg__input_title && "__tests__/template.marko/subscribe/input_title#5"), $cg__input_title && "__tests__/template.marko/subscribe/handler#6");
	}, 1, 0, 1, $scope0_reason, 2);
	_html(`<em>${_text_mark($scope0_id, "#text/2", count, 1, 0, 0)}</em></main>`);
	_scope($scope0_id, {
		input_title: input.title,
		"ClosureScopes:input_title/10": $wi__input_title && $input_title__closures,
		"ClosureScopes:handler/11": $wi__input_title && _unfilled_if($scope0_reason, 0) && $handler2__closures
	}, "__tests__/template.marko", 0, { input_title: ["input.title"] });
}, 1);
