// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = /* @__PURE__ */ new Set();
	let open = true;
	let count = 0;
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><main><button class=toggle>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_portal_class("body", "modal-open");
			_portal_resume($scope1_id, "a0", 1);
			_portal_body("body", () => {
				const $scope2_id = _scope_id();
				_html(`<div class=modal><button class=inc>${_text_mark($scope2_id, "b", count)}</button>${_el_mark($scope2_id, "a")}</div>`);
				_script($scope2_id, "a1");
				_subscribe($count__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "a2");
			}, $scope1_id, "b");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_html("</main><footer>end</footer>"), _trailers("</body></html>");
	_script($scope0_id, "a3");
	_scope($scope0_id, {
		c: open,
		d: count,
		e: $count__closures
	});
}, 1);
