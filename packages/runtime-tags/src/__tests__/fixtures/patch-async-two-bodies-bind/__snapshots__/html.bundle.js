// template.marko
const $setup = [[["Pa", "a4"], ["Pb", "a3"]]];
_shells({
	a3: "a3 !a1; D ;<button> </button>",
	a4: "a4;D ;<em> </em>",
	a: [$setup, ";D%b%;<main><!><!></main>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main>");
	_await($scope0_id, "a", input.first, (first) => {
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "a", first, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
		_scope($scope1_id, {});
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_await($scope0_id, "b", input.second, (second) => {
		const $scope2_id = _scope_id(), $fg__input_second = _filled_guard($scope0_reason, 1), $ui__input_second = _unfilled_if($scope0_reason, 1);
		$fg__input_second && _patch_write($scope2_id, "xd", second, !_server_guard($scope0_reason, 1));
		const handler = _bind_resume((event) => event.target.dataset.seen = second, "a0", $scope2_id);
		_html(`<button${_attrs({
			title: second,
			onClick: handler
		}, "a", $scope2_id, "button", 0, $scope0_reason, 1)}>${_text_mark($scope2_id, "b", second, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</button>${_el_mark($scope2_id, "a")}`);
		_script($scope2_id, "a1");
		$fg__input_second && $ui__input_second && _patch_write($scope2_id, "we", handler, 1);
		_client_guard($scope0_reason, 1) && _patch_render($scope2_id, "a2");
		_scope($scope2_id, {
			d: second,
			e: $ui__input_second && handler
		});
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_html("</main>");
}, 1);
