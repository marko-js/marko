// template.marko
const $setup = [[[
	"Tb",
	"a7",
	"",
	"a3"
]], ["a4"]];
_shells({
	a7: "a7 a2;b%;<!><!><!>",
	a: [$setup, "; b%;<button>toggle</button><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_promise = _write_guard($scope0_reason, 0), $wi__input_promise = _write_if($scope0_reason, 0), $cg__input_promise = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	const $open__closures = /* @__PURE__ */ new Set();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			{
				const $scope2_id = _scope_id();
				_try($scope2_id, "a", () => {
					_scope_reason();
					const $scope3_id = _scope_id();
					_await($scope3_id, "a", input.promise, (n) => {
						const $scope6_id = _scope_id();
						_html(`<i>${_text_mark($scope6_id, "a", n, $wg__input_promise)}</i>`);
						$wi__input_promise && _scope($scope6_id, {});
					}, $wg__input_promise, 1, 0, 0, $scope0_reason, 0);
					$cg__input_promise && _patch_render($scope3_id, "a0");
					_subscribe($wi__input_promise && $input_promise__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), $cg__input_promise && "a0", 0);
					$wg__input_promise && _resume_branch($scope3_id);
				}, void 0, () => {
					_scope_reason();
					_scope_id();
					_html("<em>caught</em>");
				}, 0, "a1");
				_scope($scope2_id, {});
				return 0;
			}
		}, $scope1_id, "a");
		_subscribe($open__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a2");
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<b>loading</b>");
	}, void 0, "a3");
	_script($scope0_id, "a4");
	_patch_let($scope0_id, "a6", open);
	_scope($scope0_id, {
		e: input.promise,
		f: open,
		g: $wi__input_promise && $input_promise__closures,
		h: $open__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.promise, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a5", "e");
}, 1);
