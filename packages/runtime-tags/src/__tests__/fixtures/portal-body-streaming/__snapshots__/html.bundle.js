// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main>`);
	_portal_class("body", "from-main");
	_portal_resume($scope0_id, "a1", 1);
	_portal_body("body", () => {
		const $scope1_id = _scope_id();
		_html(`<div class=modal><button class=inc>${_text_mark($scope1_id, "b", count)}</button>${_el_mark($scope1_id, "a")}`);
		_try($scope1_id, "c", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", resolveAfter("loaded", 1), (v) => {
				_scope_id();
				_html(`<span class=res>${_escape(v)}</span>`);
			}, 0);
		}, () => {
			_scope_reason();
			_scope_id();
			_html("loading modal");
		}, void 0, "a0");
		_html("</div>");
		_script($scope1_id, "a2");
		_subscribe($count__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a3");
	}, $scope0_id, "c");
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_await($scope5_id, "a", resolveAfter("main-done", 2), (v) => {
			_scope_id();
			_html(`<p class=main-res>${_escape(v)}</p>`);
		}, 0);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading main");
	}, void 0, "a4");
	_html("</main><footer>end</footer>"), _trailers("</body></html>");
	_scope($scope0_id, {
		d: count,
		e: $count__closures
	});
	_resume_branch($scope0_id);
}, 1);
