// template.marko
const $setup = [[["Pa", "a10"], ["Pb", "a9"]]];
_shells({
	a9: "a9 !a5; ;<button>two</button>",
	a10: "a10 !a1; ;<button>one</button>",
	a: [$setup, ";D%b%bD ;<main><!><!><em> </em></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	const $handler2__closures = /* @__PURE__ */ new Set();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.title, !_server_guard($scope0_reason, 0));
	let count = 0;
	const handler = _bind_resume((event) => event.target.dataset.seen = input.title, "a0", $scope0_id);
	_html("<main>");
	_await($scope0_id, "a", input.one, () => {
		const $scope1_id = _scope_id(), $ui__input_title = _unfilled_if($scope0_reason, 0);
		const attrs = {
			title: input.title,
			onClick: handler
		};
		_html(`<button${_attrs({
			id: "one",
			...attrs
		}, "a", $scope1_id, "button", 0, $scope0_reason, 0)}>one</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a1");
		_unfilled_if($scope0_reason, 0) && $cg__input_title && _patch_subscribe($scope1_id, "a2");
		_unfilled_if($scope0_reason, 0) && $cg__input_title && _patch_subscribe($scope1_id, "a3");
		$cg__input_title && _patch_render($scope1_id, "a4");
		_subscribe($ui__input_title && $handler2__closures, _subscribe($ui__input_title && $input_title__closures, _scope($scope1_id, {}), $cg__input_title && "a2"), $cg__input_title && "a3");
	}, 1, 0, 1, 1, $scope0_reason, 1);
	_await($scope0_id, "b", input.two, () => {
		const $scope2_id = _scope_id(), $ui__input_title2 = _unfilled_if($scope0_reason, 0);
		const attrs = {
			title: input.title,
			onClick: handler
		};
		_html(`<button${_attrs({
			id: "two",
			...attrs
		}, "a", $scope2_id, "button", 0, $scope0_reason, 0)}>two</button>${_el_mark($scope2_id, "a")}`);
		_script($scope2_id, "a5");
		_unfilled_if($scope0_reason, 0) && $cg__input_title && _patch_subscribe($scope2_id, "a6");
		_unfilled_if($scope0_reason, 0) && $cg__input_title && _patch_subscribe($scope2_id, "a7");
		$cg__input_title && _patch_render($scope2_id, "a8");
		_subscribe($ui__input_title2 && $handler2__closures, _subscribe($ui__input_title2 && $input_title__closures, _scope($scope2_id, {
			Ck: $wi__input_title && 1,
			Cl: $wi__input_title && 1
		}), $cg__input_title && "a6"), $cg__input_title && "a7");
	}, 1, 0, 1, 1, $scope0_reason, 2);
	_html(`<em>${_text_mark($scope0_id, "c", count, 1, 0, 0)}</em></main>`);
	_scope($scope0_id, {
		f: input.title,
		k: $wi__input_title && $input_title__closures,
		l: $wi__input_title && _unfilled_if($scope0_reason, 0) && $handler2__closures
	});
}, 1);
