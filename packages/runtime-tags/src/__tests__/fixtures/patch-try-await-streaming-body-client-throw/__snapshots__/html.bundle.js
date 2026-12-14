// template.marko
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"Tc",
	"a5",
	"",
	"a9"
]], ["a10"]];
_shells({
	a2: "a2",
	a3: "a3;D%l%;<div id=done><!> done</div><!><!>",
	a4: [[[["Pa", "a3"]]], ";b%;<!><!><!>"],
	a5: [[[[
		"Ta",
		"a4",
		"a2"
	]]], ";D%;<section><!></section>"],
	a: [$setup, "; D l%;<button> </button><!><!>"],
	a1: "a1 !;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_msg = _client_guard($scope0_reason, 3), $wg__input_msg = _write_guard($scope0_reason, 3), $wg__input_show = _write_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 4), $wi__input_promise__OR__input_msg__OR__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_msg__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html("<section>");
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", input.promise, () => {
				const $scope3_id = _scope_id();
				_html(`<div id=done>${_text_mark($scope3_id, "a", input.msg, $wg__input_msg, $scope0_reason, 3)} done</div>`);
				_if(() => {
					if (input.show) {
						const $scope6_id = _scope_id();
						let open = true;
						_if(() => {
							{
								const $scope7_id = _scope_id();
								_html(`<p>${_escape(boom("late"))}</p>`);
								_scope($scope7_id, {});
								return 0;
							}
						}, $scope6_id, "a", 1, 1, 0, 0, 1);
						_patch_let($scope6_id, "a0", open);
						_scope($scope6_id, {});
						return 0;
					}
				}, $scope3_id, "b", 1, $wg__input_show, 1, 0, 0, ["a1"], $scope0_reason, 4);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope3_id, "a6", $cg__input_msg);
				_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope3_id, "a7", $cg__input_show);
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_show__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_msg__closures, _scope($scope3_id, {}), $cg__input_msg && "a6", $wg__input_msg || $wg__input_show), $cg__input_show && "a7", $wg__input_msg || $wg__input_show);
				$wg__input_msg || $wg__input_show || _resume_branch($scope3_id);
			}, 1, 0, 1, 0, $scope0_reason, 2);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a8", 1);
			$wi__input_promise__OR__input_msg__OR__input_show && _subscribe(_unfilled_if($scope0_reason, 2) && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 2) && "a8", 0);
			$wi__input_promise__OR__input_msg__OR__input_show && _resume_branch($scope2_id);
		}, void 0, (err) => {
			_scope_reason();
			const $scope5_id = _scope_id();
			_html(`<p>${_text_mark($scope5_id, "a", err.message, 1, 4, 0)}</p>`);
			_scope($scope5_id, {});
		}, 0, "a2", "a4");
		_html("</section>");
		$wi__input_promise__OR__input_msg__OR__input_show && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a9");
	_script($scope0_id, "a10");
	_patch_let($scope0_id, "a11", count);
	_scope($scope0_id, {
		i: count,
		k: _write_if($scope0_reason, 3) && _unfilled_if($scope0_reason, 3) && $input_msg__closures,
		l: _write_if($scope0_reason, 4) && _unfilled_if($scope0_reason, 4) && $input_show__closures,
		j: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_promise__closures
	});
}, 1);
